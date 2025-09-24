import { createFileRoute, useRouter } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { env } from "cloudflare:workers";

const KV_KEY = "count";

async function readKvCount() {
  return Number.parseInt((await env.KV.get(KV_KEY)) ?? "0", 10);
}

const getKvCount = createServerFn({ method: "GET" }).handler(() =>
  readKvCount(),
);

const updateKvCount = createServerFn({ method: "POST" })
  .inputValidator((count: number) => count)
  .handler(async ({ data }) => {
    const currentCount = await readKvCount();

    await env.KV.put(KV_KEY, `${currentCount + data}`);
  });

export const Route = createFileRoute("/")({
  component: Home,
  loader: async () => await getKvCount(),
});

function Home() {
  const router = useRouter();
  const state = Route.useLoaderData();

  return (
    <div>
      <button
        type="button"
        onClick={() => {
          updateKvCount({ data: 1 }).then(() => router.invalidate());
        }}
      >
        KV - Add 1 to {state}?
      </button>
    </div>
  );
}
