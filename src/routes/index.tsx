import { createFileRoute, redirect, useRouter } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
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

const checkIfWeShouldRedirect = createServerFn({ method: "GET" }).handler(
  () => {
    const request = getRequest();
    const url = new URL(request.url);

    if (url.searchParams.has("shop")) {
      console.log(`This is a request from within the admin so we'll redirect`);

      console.log(`url.searchParams`, url.searchParams.toString());

      throw redirect({
        href: `/app?${url.searchParams.toString()}`,
      });
    }
  },
);

export const Route = createFileRoute("/")({
  component: Home,
  beforeLoad: async () => await checkIfWeShouldRedirect(),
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
