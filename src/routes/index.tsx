import * as fs from "node:fs";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { env } from "cloudflare:workers";

const FILE_PATH = "count.txt";
const KV_KEY = "count";

async function readFileCount() {
  return Number.parseInt(
    await fs.promises.readFile(FILE_PATH, "utf-8").catch(() => "0"),
    10,
  );
}

async function readKvCount() {
  return Number.parseInt((await env.KV.get(KV_KEY)) ?? "0", 10);
}

const getFileCount = createServerFn({ method: "GET" }).handler(() =>
  readFileCount(),
);

const getKvCount = createServerFn({ method: "GET" }).handler(() =>
  readKvCount(),
);

const updateFileCount = createServerFn({ method: "POST" })
  .inputValidator((count: number) => count)
  .handler(async ({ data }) => {
    const currentCount = await readFileCount();

    await fs.promises.writeFile(FILE_PATH, `${currentCount + data}`);
  });

const updateKvCount = createServerFn({ method: "POST" })
  .inputValidator((count: number) => count)
  .handler(async ({ data }) => {
    const currentCount = await readKvCount();

    await env.KV.put(KV_KEY, `${currentCount + data}`);
  });

export const Route = createFileRoute("/")({
  component: Home,
  loader: async () => await getFileCount(),
});

function Home() {
  const router = useRouter();
  const state = Route.useLoaderData();

  return (
    <div>
      <button
        type="button"
        onClick={() => {
          updateFileCount({ data: 1 }).then(() => router.invalidate());
        }}
      >
        FILE - Add 1 to {state}?
      </button>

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
