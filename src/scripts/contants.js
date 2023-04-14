let MAGIC_API_VERSION_TEXT = process.env.VUE_APP_MA_VERSION
let MAGIC_API_VERSION = 'V' + MAGIC_API_VERSION_TEXT.replace(/\./g, '_')

const contants = {
  BASE_URL: '', //UI 对应的接口路径
  ESB_SERVICE_NAME: 'egrand-esb', // ESB服务名称
  AUTH_SERVICE_NAME: 'egrand-cloud-spb-auth', // 认证服务名称
  WEBSOCKET_SERVER: 'http://10.1.11.151:19016', //WebSocket服务地址
  // WEBSOCKET_SERVER: 'http://10.1.10.97:19200', //WebSocket服务地址
  SERVER_URL: '', //接口对应的路径
  AUTO_SAVE: true, // 是否自动保存
  DECORATION_TIMEOUT: 10000,
  API_DEFAULT_METHOD: 'GET',
  MAGIC_API_VERSION_TEXT,
  MAGIC_API_VERSION,
  HEADER_REQUEST_SESSION: 'Sweet-Request-Client-Id',
  HEADER_REQUEST_SESSION_VALUE: '',
  HEADER_REQUEST_BREAKPOINTS: 'Magic-Request-Breakpoints',
  HEADER_RESPONSE_MAGIC_CONTENT_TYPE: 'ma-content-type',
  HEADER_APPLICATION_STREAM: 'application/octet-stream',
  HEADER_CONTENT_DISPOSITION: 'ma-content-disposition',
  HEADER_MAGIC_TOKEN: 'Authorization',
  HEADER_MAGIC_TOKEN_VALUE: 'unauthorization',
  EGD_HEADER_VERSION_NAME: 'e-g-d-version',
  EGD_HEADER_VERSION_VALUE: 'zzh',
  // EGD_HEADER_VERSION_VALUE: '',
  IGNORE_VERSION: 'ignore-version',
  RECENT_OPENED_TAB: 'recent_opened_tab',
  RECENT_OPENED: 'recent_opened',
  RESPONSE_CODE_DEBUG: 1000,
  RESPONSE_CODE_SCRIPT_ERROR: -1000,
  RESPONSE_NO_PERMISSION: -10,
  LOG_MAX_ROWS: Infinity,
  DEFAULT_EXPAND: true,
  JDBC_DRIVERS: [],
  DATASOURCE_TYPES: [],
  OPTIONS: [],
  EDITOR_FONT_FAMILY: 'JetBrainsMono, Consolas, "Courier New",monospace, 微软雅黑',
  EDITOR_FONT_SIZE: 14,
  config: {}
}

export default contants
