import ToolsPage from "./pages/tools/ToolsPage";
import LinkScanPage from "./pages/tools/LinkScanPage";
import HashCheckPage from "./pages/tools/HashCheckPage";
import PasswordLeakPage from "./pages/tools/PasswordLeakPage";
import EmailHeaderPage from "./pages/tools/EmailHeaderPage";


export default function App() {
  return (
    <>
      <ToolsPage />
      <LinkScanPage />
      <HashCheckPage />
      <PasswordLeakPage/>
      <EmailHeaderPage/>
    </>
  );

}