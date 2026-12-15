module.exports = function babelConfig(api) {
  api.cache(true)
  api.assertVersion("^7.19.3")

  const presets = [
    [
      "react-app",
      {
        "flow": false,
        "typescript": true,
        "helpers": false
      }
    ]
  ]

  const plugins = [
    ["@emotion/babel-plugin"],
    ["@babel/plugin-transform-react-jsx", {
      "runtime": "automatic",
      "importSource": "@emotion/react"
    }]
  ]

  return {
    presets,
    plugins,
    env: {
      test: {
        // ESM-only dependencies transformed by jest (e.g. pkijs) use static class blocks
        plugins: ["@babel/plugin-transform-class-static-block"]
      }
    }
  }
}
