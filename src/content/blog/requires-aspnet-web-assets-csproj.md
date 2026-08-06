---
title: "blazor.web.js returns 404 on .NET 10: set RequiresAspNetWebAssets"
description: "If an ASP.NET Core project has no .razor files of its own, .NET 10 stops publishing the Blazor framework assets. One csproj property fixes it, and no NuGet package can set it on your behalf."
pubDate: 2026-08-04
tags: [".NET 10", "Blazor", "MSBuild", "csproj"]
---

I ran into this in an open source project and it took a while to place, because the failure has no error attached to it. The page renders, the layout is right, nothing throws, and every interactive component is dead. In the network tab, `_framework/blazor.web.js` is a 404.

If you are here from a search, the fix is one line in your csproj:

```xml
<PropertyGroup>
  <RequiresAspNetWebAssets>true</RequiresAspNetWebAssets>
</PropertyGroup>
```

The rest of this is why that property exists, and why a library you install cannot set it for you.

## Why it starts on .NET 10

On .NET 8 and .NET 9, `blazor.web.js` is embedded in `Microsoft.AspNetCore.Components.Endpoints`. That assembly is part of the shared framework, so the script travels with it and your project does not have to publish anything for the file to be served.

.NET 10 removed the embedded copy. The script now lives in the `Microsoft.AspNetCore.App.Internal.Assets` pack, and that pack is only referenced when `RequiresAspNetWebAssets` is true.

The Web SDK sets that property for you, but only when the project contains `.razor` content. That is a reasonable default and it covers the common case. It misses the case where the Razor components come from somewhere else: a class library, or a package, with the host being a plain Web API or MVC project. Such a host has no `.razor` files, so the property stays false, the assets pack is never referenced, and the script is never published.

Which is how you get a 404 for a framework file you never asked to manage.

## The part that surprised me

If you maintain the library rather than the app, the obvious instinct is to set the property from inside the package so consumers do not have to. A NuGet package can ship MSBuild files that are imported into the consuming project, so this looks like a solved problem.

It is not, and it fails twice for two different reasons.

**First attempt, in `buildTransitive/Package.props`:**

```xml
<Project>
  <PropertyGroup Condition="'$(UsingMicrosoftNETSdkWeb)' == 'true'">
    <RequiresAspNetWebAssets>true</RequiresAspNetWebAssets>
  </PropertyGroup>
</Project>
```

This never fires. NuGet imports `buildTransitive` `.props` near the top of the project, before `Microsoft.NET.Sdk.Web` has run, so `UsingMicrosoftNETSdkWeb` is still empty when the condition is evaluated. The condition is false, the assignment is skipped, and nothing tells you it did not happen.

**Second attempt, the same property group moved to `Package.targets`.** `.targets` are imported late, so the SDK property is set by then and the condition is finally true.

This one is more interesting, because it works on the second build and fails on a clean machine:

1. `RequiresAspNetWebAssets` has to be visible during **restore**, since restore decides whether to pull in the assets pack.
2. The MSBuild file that sets it lives inside the package.
3. The package is not on disk until restore has finished.

Restore cannot see a property that only exists as a result of restore. There is no ordering trick that gets around it, and the `.props` versus `.targets` distinction is irrelevant once you are inside restore. A package cannot influence its own restore on a first clean build.

That generalises past this bug, and it is the part I actually wanted to write down. Any property that has to be set before or during restore has to come from the project, a `Directory.Build.props`, or the SDK. It cannot come from a package, however the package is authored.

## So what should a library do

Document the property and fail loudly.

Since the library cannot set it, the next best thing is to not let the failure be silent. A build-time check in a `.targets` file turns a dead UI into a build warning, which is a much shorter debugging session:

```xml
<Target Name="WarnMissingWebAssets"
        BeforeTargets="Build"
        Condition="'$(UsingMicrosoftNETSdkWeb)' == 'true'
                   AND '$(RequiresAspNetWebAssets)' != 'true'">
  <Warning Text="Set &lt;RequiresAspNetWebAssets&gt;true&lt;/RequiresAspNetWebAssets&gt; in this project or _framework/blazor.web.js will 404 at runtime." />
</Target>
```

The other option, which the project I was looking at took, is to stop depending on the published asset: embed a copy of the script in the library and serve it from an endpoint, so a host that never sets the property still works. That removes the configuration step and buys a version-drift problem in exchange, because you are now shipping a copy of a framework file. Worth it for some libraries, not for others.

If it is your own application rather than a library, ignore all of that and add the property. It is one line and it is the intended answer.
