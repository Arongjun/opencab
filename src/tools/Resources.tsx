import { RESOURCES } from "../data/resources";
import { ToolShell } from "../components/ToolShell";
import { openUrl } from "@tauri-apps/plugin-opener";

export function Resources() {
  return (
    <ToolShell
      id="resources"
      title="资源中心"
      subtitle="学习与规范入口（无广告、无积分）"
    >
      <div className="card-grid">
        {RESOURCES.map((r) => (
          <div key={r.title} className="panel resource-card">
            <span className="tag">{r.tag}</span>
            <h3>{r.title}</h3>
            <p>{r.desc}</p>
            {r.url ? (
              <button
                type="button"
                className="primary"
                onClick={() => {
                  void openUrl(r.url!).catch(() => {
                    window.open(r.url, "_blank");
                  });
                }}
              >
                打开链接
              </button>
            ) : (
              <span className="muted">应用内工具 / 文档</span>
            )}
          </div>
        ))}
      </div>
      <div className="callout" style={{ marginTop: 16 }}>
        远程下载、培训引流、加密狗类能力不在开源主仓提供。需要时可由社区插件扩展。
      </div>
    </ToolShell>
  );
}
