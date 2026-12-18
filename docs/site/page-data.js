window.PROJECT = {
  "repo": "LuaApiTemplate",
  "name": "Lua API Template",
  "mark": "route",
  "accent": "#4c568c",
  "soft": "#eeedf7",
  "eyebrow": "LUA 5.1 / LUA-HTTP / DKJSON",
  "title": "A small API.",
  "italic": "Room to build.",
  "intro": "A Docker-first Lua service template with maintained HTTP handling, a compact exact-match router, and JSON responses. Keep the first request easy to follow.",
  "tags": [
    "Lua 5.1",
    "lua-http server",
    "Busted route tests"
  ],
  "figure": [
    "METHOD + PATH",
    "EXACT-MATCH ROUTER",
    "RESPONSE TUPLE"
  ],
  "heroCode": "GET /health?verbose=true\n              ↓\nGET /health\n{ \"status\": \"UP\" }",
  "facts": [
    [
      "02",
      "REGISTERED ROUTES"
    ],
    [
      "18080",
      "DEFAULT HOST PORT"
    ],
    [
      "lua-http",
      "HTTP PARSING & I/O"
    ],
    [
      "Busted",
      "ROUTER TESTS"
    ]
  ],
  "features": [
    [
      "Normalise the request.",
      "The router uppercases methods and strips query strings or fragments before exact path lookup."
    ],
    [
      "Return a small contract.",
      "Handlers receive method, path, and headers; they return a body, status, and optional content type."
    ],
    [
      "Keep transport maintained.",
      "lua-http handles the HTTP server and streams, while dkjson handles the health JSON encoding."
    ]
  ],
  "flow": [
    "HTTP request → lua-http",
    "Normalised method + path",
    "Handler → status / body / type"
  ],
  "code": "app_router:add_route(\"GET\", \"/health\", function()\n    return json.encode({ status = \"UP\" }),\n           200, \"application/json; charset=utf-8\"\nend)",
  "codeFile": "src/main.lua",
  "start": "docker compose up --build\n# Open http://localhost:18080/health\n\ndocker compose run --rm test",
  "startNote": "Use HOST_PORT=8080 to override the host port. Docker is the supported runtime path described by the README.",
  "scope": "This is a small service template, not an authentication or multi-tenant platform. Only GET / and GET /health are registered initially. The browser preview illustrates routing, not a running Lua server.",
  "sources": [
    "README.md",
    "src/router.lua",
    "src/server.lua",
    "src/main.lua",
    "tests/router_spec.lua"
  ],
  "demo": "route",
  "demoTitle": "Try the route lookup.",
  "demoDescription": "Edit the method or path and inspect the same normalisation decisions as the Lua router. No network request is made.",
  "fields": [
    [
      "method",
      "HTTP method",
      "get"
    ],
    [
      "path",
      "Request path",
      "/health?verbose=true"
    ]
  ],
  "action": "Resolve route",
  "test": "200"
};
