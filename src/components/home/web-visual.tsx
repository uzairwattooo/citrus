import {
  ArrowUpRight,
  Check,
  Code2,
  Command,
  LayoutDashboard,
  Search,
  Settings2,
} from "lucide-react";

export function WebVisual() {
  return (
    <div
      className="web-visual"
      aria-label="Illustration of a software dashboard and code interface"
      role="img"
    >
      <div className="web-browser">
        <div className="web-browser-bar">
          <span className="window-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="browser-address mono">
            citrus / product / dashboard
          </span>
          <ArrowUpRight size={13} />
        </div>
        <div className="browser-shell">
          <aside className="browser-sidebar">
            <div className="browser-avatar">C</div>
            <span className="side-active">
              <LayoutDashboard size={15} />
            </span>
            <span>
              <Search size={15} />
            </span>
            <span>
              <Settings2 size={15} />
            </span>
          </aside>
          <div className="browser-main">
            <div className="browser-overline mono">
              WORKSPACE / OVERVIEW <span>● INTERFACE CONCEPT</span>
            </div>
            <h3>Your work, in focus.</h3>
            <p>Everything connected in one clear view.</p>
            <div className="browser-stat-row">
              <div>
                <small>Active flows</small>
                <strong>
                  — <span>↗</span>
                </strong>
                <i />
              </div>
              <div>
                <small>Tasks complete</small>
                <strong>
                  — <span>↗</span>
                </strong>
                <i />
              </div>
              <div>
                <small>Needs review</small>
                <strong>
                  — <span>→</span>
                </strong>
                <i />
              </div>
            </div>
            <div className="browser-table">
              <div className="browser-table-head">
                <span>RECENT ACTIVITY</span>
                <span>STATUS</span>
              </div>
              <div>
                <span>
                  <span className="table-square orange" />
                  New request captured
                </span>
                <span className="status-chip">Complete</span>
              </div>
              <div>
                <span>
                  <span className="table-square" />
                  Agent analysis ready
                </span>
                <span className="status-chip pending">Review</span>
              </div>
              <div>
                <span>
                  <span className="table-square dark" />
                  Data synced to workspace
                </span>
                <span className="status-chip">Complete</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="web-code-panel">
        <div className="code-panel-head mono">
          <Code2 size={15} /> app/api/route.ts{" "}
          <span>
            <Command size={12} /> K
          </span>
        </div>
        <div className="code-lines mono">
          <span>
            <b>01</b>
            <em>export async function</em> POST(req) &#123;
          </span>
          <span>
            <b>02</b> &nbsp; <em>const</em> data = <i>await</i> req.json();
          </span>
          <span>
            <b>03</b> &nbsp; <i>await</i> validate(data);
          </span>
          <span>
            <b>04</b> &nbsp; <i>return</i> Response.json(&#123;
          </span>
          <span>
            <b>05</b> &nbsp; &nbsp; status:{" "}
            <strong>&quot;connected&quot;</strong>
          </span>
          <span>
            <b>06</b> &nbsp; &#125;);
          </span>
          <span>
            <b>07</b>&#125; <Check size={12} />
          </span>
        </div>
      </div>
    </div>
  );
}
