// The demo's mock server, which runs with hosseintorabi.com. These addresses
// are public: everything in this app is visible to visitors.
// Set REACT_APP_API_URL and REACT_APP_WS_URL to use another server locally.
const SERVER = "www.hosseintorabi.com/api/portfolio";

export const API_URL = process.env.REACT_APP_API_URL || `https://${SERVER}`;
export const WS_URL = process.env.REACT_APP_WS_URL || `wss://${SERVER}`;
