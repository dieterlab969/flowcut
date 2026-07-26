<!DOCTYPE html>
<html lang="en" class="h-full">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="csrf-token" content="{{ csrf_token() }}" />
    <title>FlowCut — Video Production Pipeline</title>
    <meta name="description" content="Asynchronous video production pipeline management powered by a state machine engine." />
    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.tsx'])
</head>
<body class="h-full bg-gray-950 text-gray-100 antialiased">
    <div id="app" class="h-full"></div>
</body>
</html>
