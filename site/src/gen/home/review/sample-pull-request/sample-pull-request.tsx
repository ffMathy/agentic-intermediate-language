import { specProjects } from "../../../spec";
import { Stack } from "../../../parts/stack/stack";
import { PullRequestDiff } from "./pull-request-diff/pull-request-diff";
import { ScenarioReadme } from "./scenario-readme/scenario-readme";

const shotsRoot = "examples/tictactoe/ail/";

const project = specProjects.find((p) => p.key === "tictactoe");

const shotFor = (test: string) =>
  project?.shots.find((s) => s.node === "WatchADemo" && s.test === test);

const firstShot = shotFor("perfect play ends in a draw");
const secondShot = shotFor("watch again");

const shots = [firstShot, secondShot].filter(
  (s): s is NonNullable<typeof s> => s !== undefined,
);

const generatedPaths: string[] = [
  "examples/tictactoe/src/gen/app/demo/watch-a-demo.tsx",
  "examples/tictactoe/ail.lock.json",
  "examples/tictactoe/ail/app/demo/shots/shots.json",
  ...(secondShot
    ? [
        ...secondShot.steps.map((step) => shotsRoot + step.path),
        shotsRoot + secondShot.path,
      ]
    : []),
];

const rowStyle = (index: number) => ({
  display: "flex",
  flexWrap: "wrap" as const,
  alignItems: "center",
  gap: "var(--space-2)",
  padding: "var(--space-2) var(--space-3)",
  background: "var(--color-surface-raised)",
  fontSize: "var(--font-tiny)",
  ...(index > 0 ? { borderTop: "1px solid var(--color-border)" } : {}),
});

/** "a pull request for one spec change to the demo, in the shape GitHub shows it: a title, a summary of the files, then the files" */
export function SamplePullRequest() {
  return (
    <div
      role="region"
      aria-label="Sample pull request"
      style={{
        background: "var(--color-surface)",
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
        boxShadow: "0 12px 32px rgba(42, 26, 14, 0.10)",
      }}
    >
      <Stack dir="v" align="stretch">
        <div
          style={{
            padding: "var(--space-4) clamp(16px, 4vw, 24px)",
            borderBottom: "1px solid var(--color-border)",
          }}
        >
          <h3
            style={{
              margin: 0,
              fontSize: "var(--font-lead)",
              fontWeight: 700,
              color: "var(--color-text)",
            }}
          >
            Let viewers watch the demo again
          </h3>
          <p
            style={{
              margin: "var(--space-1) 0 0 0",
              fontSize: "var(--font-small)",
              color: "var(--color-text-muted)",
            }}
          >
            <span
              style={{
                display: "inline-block",
                padding: "2px var(--space-2)",
                borderRadius: "var(--radius-pill)",
                background: "var(--color-pass)",
                color: "var(--color-on-accent)",
                fontSize: "var(--font-tiny)",
                fontWeight: 700,
                marginRight: "var(--space-2)",
              }}
            >
              Open
            </span>
            wants to merge 1 commit into main · examples/tictactoe
          </p>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "var(--space-2)",
            padding: "var(--space-3) clamp(16px, 4vw, 24px)",
            background: "var(--color-surface-raised)",
            borderBottom: "1px solid var(--color-border)",
          }}
        >
          <span
            style={{
              padding: "var(--space-1) var(--space-3)",
              borderRadius: "var(--radius-pill)",
              fontSize: "var(--font-small)",
              fontWeight: 700,
              background: "var(--color-accent)",
              color: "var(--color-on-accent)",
            }}
          >
            To review: 1 spec file, 2 scenario READMEs
          </span>
          <span
            style={{
              padding: "var(--space-1) var(--space-3)",
              borderRadius: "var(--radius-pill)",
              fontSize: "var(--font-small)",
              fontWeight: 600,
              background: "var(--color-surface)",
              color: "var(--color-text-muted)",
              border: "1px solid var(--color-border)",
            }}
          >
            Collapsed: what ail build wrote, screenshots included
          </span>
        </div>
        <Stack dir="v" gap="space.3" align="stretch" pad="space.3">
          <PullRequestDiff />
          <Stack dir="v" gap="space.3" align="stretch">
            {shots.map((shot) => (
              <ScenarioReadme
                key={shot.doc}
                path={shotsRoot + shot.doc}
                node={shot.node}
                test={shot.test}
                ok={shot.ok}
                why={shot.why}
                steps={shot.steps.map((step) => ({
                  caption: step.caption,
                  src: step.src,
                }))}
                src={shot.src}
              />
            ))}
          </Stack>
          <div
            style={{
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-md)",
              overflow: "hidden",
            }}
          >
            <Stack dir="v" align="stretch">
              {generatedPaths.map((path, index) => (
                <div key={path} style={rowStyle(index)}>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      color: "var(--color-text-muted)",
                      overflowWrap: "anywhere",
                      flex: "1 1 220px",
                    }}
                  >
                    {path}
                  </span>
                  <span style={{ color: "var(--color-text-muted)" }}>
                    Generated files are not rendered by default.
                  </span>
                  <span
                    style={{
                      color: "var(--color-accent)",
                      fontWeight: 600,
                      textDecoration: "underline",
                    }}
                  >
                    Load diff
                  </span>
                </div>
              ))}
              {firstShot ? (
                <div style={rowStyle(generatedPaths.length)}>
                  <span style={{ color: "var(--color-text-muted)" }}>
                    {"and {count} more screenshots".replace(
                      "{count}",
                      String(firstShot.steps.length + 1),
                    )}
                  </span>
                </div>
              ) : null}
            </Stack>
          </div>
        </Stack>
      </Stack>
    </div>
  );
}
