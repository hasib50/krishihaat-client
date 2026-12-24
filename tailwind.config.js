module.exports = {
  content: ["./app/**/*.js", "./components/**/*.js"],
  theme: { extend: { fontFamily: { display: ["Poppins", "Hind Siliguri", "sans-serif"], body: ["Poppins", "Hind Siliguri", "sans-serif"] } } },
  plugins: [require("daisyui")],
  daisyui: { themes: [{ haat: {
    primary: "#2F5D2C", "primary-content": "#ffffff", secondary: "#E2A614", "secondary-content": "#1B2A18",
    accent: "#1B3419", neutral: "#1C2A1A", "base-100": "#F4F6EE", "base-200": "#E9EEDF", "base-300": "#D8DFCB",
    "base-content": "#1C2A1A", success: "#3F7D36", warning: "#D99A0B", error: "#B3261E", info: "#2380B5",
    "--rounded-btn": "0.7rem", "--rounded-box": "1rem" } }, { haatdark: {
    primary: "#4F9446", "primary-content": "#ffffff", secondary: "#E2A614", "secondary-content": "#1B2A18",
    accent: "#1B3419", neutral: "#33442F", "base-100": "#111A10", "base-200": "#22301F", "base-300": "#33442F",
    "base-content": "#E8EFE0", success: "#6DBA60", warning: "#E8B13A", error: "#F2766B", info: "#5BB0DE",
    "--rounded-btn": "0.7rem", "--rounded-box": "1rem" } }] }
};
