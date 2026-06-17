// import { title } from "process";
import "./global.css";

export const metadata = {
    title: "Agentic Forge",
    description: "Agentic Forge - Agentic AI Research Copilot",
}

const Rootlayout = ({ children }) => {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}

export default Rootlayout;