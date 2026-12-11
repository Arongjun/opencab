import sponsor from "../assets/wechat-sponsor.jpg";
import { ToolShell } from "../components/ToolShell";

export function About() {
  return (
    <ToolShell
      id="about"
      title="关于与支持"
      subtitle="开柜 OpenCab · 非商业开源 · 欢迎赞赏"
    >
      <div className="about-grid">
        <div className="panel about-copy">
          <h3 className="panel-title">开柜 OpenCab</h3>
          <p>
            面向仪控、电气、自动化现场的工具箱。无广告、无积分，计算与清单优先离线可用。
          </p>
          <ul className="bullet-list">
            <li>协议：PolyForm Noncommercial 1.0.0（禁止商用）</li>
            <li>必须保留版权声明与署名来源，不得擅自更换作者信息</li>
            <li>版本 v0.1.1 · 欢迎 Issue / PR（非商业用途）</li>
          </ul>
          <p className="muted">
            免责：电气与仪表结果为工程估算，正式选型与计量请以规范、厂家资料与检定为准。
          </p>
        </div>
        <div className="panel about-sponsor">
          <h3 className="panel-title">赞赏支持</h3>
          <p className="muted">感谢，你的支持就是我的动力！</p>
          <img
            className="sponsor-qr"
            src={sponsor}
            alt="薛定谔的猫 的赞赏码"
          />
          <p className="sponsor-name">薛定谔的猫 的赞赏码</p>
        </div>
      </div>
    </ToolShell>
  );
}
