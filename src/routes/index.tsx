import * as fs from "node:fs";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";

const FILE_PATH = "count.txt";

async function readCount() {
  return Number.parseInt(
    await fs.promises.readFile(FILE_PATH, "utf-8").catch(() => "0"),
    10,
  );
}

const getCount = createServerFn({ method: "GET" }).handler(() => readCount());

const updateCount = createServerFn({ method: "POST" })
  .inputValidator((count: number) => count)
  .handler(async ({ data }) => {
    const currentCount = await readCount();

    await fs.promises.writeFile(FILE_PATH, `${currentCount + data}`);
  });

export const Route = createFileRoute("/")({
  component: Home,
  loader: async () => await getCount(),
});

function Home() {
  const router = useRouter();
  const state = Route.useLoaderData();

  return (
    <button
      type="button"
      onClick={() => {
        updateCount({ data: 1 }).then(() => router.invalidate());
      }}
    >
      Add 1 to {state}?
    </button>
  );
}
