const webpack = require('webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const {
  phaser,
  phaserModule,
  nodeModules,
  dist,
  ghpages,
  ghPagesAppName
} = require('./paths');
const TerserPlugin = require('terser-webpack-plugin');

const definePlugin = new webpack.DefinePlugin({
  WEBGL_RENDERER: true,
  CANVAS_RENDERER: true,
  'typeof SHADER_REQUIRE': JSON.stringify(false),
  'typeof CANVAS_RENDERER': JSON.stringify(true),
  'typeof WEBGL_RENDERER': JSON.stringify(true),
  'process.env.NODE_ENV': JSON.stringify('production')
});

const htmlPlugin = new HtmlWebpackPlugin({
  template: './src/index.html',
  filename: './index.html'
});

const minimizePlugin = new TerserPlugin({
  extractComments: true,
  parallel: true,
  terserOptions: {
    // https://github.com/webpack-contrib/terser-webpack-plugin#terseroptions
    compress: {
      drop_console: true
    }
  }
});

module.exports = (env, options) => {
  return {
    mode: 'production',
    output: {
      path: env.ghpages ? ghpages : dist,
      filename: '[name].bundle.js',
      chunkFilename: '[name].bundle.js',
      assetModuleFilename: '[contenthash][ext]',
      publicPath: env.ghpages ? `/${ghPagesAppName}/` : '/',
      clean: true
    },
    optimization: {
      minimizer: [minimizePlugin],
      splitChunks: {
        chunks: 'all'
      }
    },
    plugins: [definePlugin, htmlPlugin],
    module: {
      rules: [
        {
          test: /\.js$/,
          exclude: [nodeModules],
          use: {
            loader: 'babel-loader',
            options: {
              cacheDirectory: true
            }
          }
        },
        {
          test: /\.(png|jpg|gif|ico|svg|pvr|pkm|static|mp3|webm)$/,
          exclude: [nodeModules],
          type: 'asset/resource'
        },
        {
          test: [/\.vert$/, /\.frag$/],
          exclude: [nodeModules],
          type: 'asset/source'
        },

        {
          test: /\.css$/,
          use: [
            {
              loader: 'style-loader'
            },
            {
              loader: 'css-loader',
              options: {
                modules: {
                  mode: 'local',
                  namedExport: false,
                  exportLocalsConvention: 'dashes'
                },
                importLoaders: 1,
                sourceMap: true
              }
            }
          ]
        }
      ]
    },
    resolve: {
      fallback: {
        fs: false,
        net: false,
        tls: false
      }
    }
  };
};
