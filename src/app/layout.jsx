// 1. 在这里导入 8 个 CSS（来自 main.jsx，顺序不变，路径用 ../css/...）
import "../css/reset.css";
import "../css/variables.css";
import "../css/layout.css";
import "../css/hero.css";
import "../css/nav.css";
import "../css/cards.css";
import "../css/lab.css";
import "../css/responsive.css";


// 2. 页面标题：对应 index.html 的 <title>
export const metadata = {
  title: "zero to tech",
  description: "个人主页 + 文字实验室",
};


// 3. 根布局：必须有 <html> 和 <body>
export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>
        <div className="app-shell">
          <div className="page-shell">
            <main className="page-content">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}