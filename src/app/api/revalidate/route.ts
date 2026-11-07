import { revalidatePath } from "next/cache";
import type { NextRequest } from "next/server";

export const dynamic = "force-dynamic";

const SECRET = process.env.SANITY_REVALIDATE_SECRET;

interface SanityWebhookBody {
  _type?: string;
  _id?: string;
  slug?: { current?: string } | string;
}

function pathsFor(body: SanityWebhookBody): string[] {
  const slug =
    typeof body.slug === "string" ? body.slug : body.slug?.current ?? undefined;

  switch (body._type) {
    case "blogPost": {
      const out = ["/blog", "/llms.txt"];
      if (slug) out.push(`/blog/${slug}`);
      return out;
    }
    case "courseEvent":
      return ["/formazione"];
    case "partner":
      return ["/", "/chi-siamo"];
    default:
      return [];
  }
}

export async function POST(request: NextRequest) {
  if (!SECRET) {
    return Response.json(
      { revalidated: false, error: "Server not configured" },
      { status: 500 }
    );
  }

  const provided =
    request.headers.get("x-sanity-webhook-secret") ??
    request.nextUrl.searchParams.get("secret");

  if (provided !== SECRET) {
    return Response.json(
      { revalidated: false, error: "Invalid secret" },
      { status: 401 }
    );
  }

  let body: SanityWebhookBody;
  try {
    body = (await request.json()) as SanityWebhookBody;
  } catch {
    return Response.json(
      { revalidated: false, error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const paths = pathsFor(body);
  if (paths.length === 0) {
    return Response.json({
      revalidated: false,
      reason: `Unhandled _type: ${body._type ?? "missing"}`,
      now: Date.now(),
    });
  }

  for (const p of paths) {
    revalidatePath(p);
  }

  return Response.json({
    revalidated: true,
    type: body._type,
    paths,
    now: Date.now(),
  });
}

// Reject other methods explicitly
export async function GET() {
  return Response.json({ error: "Method Not Allowed" }, { status: 405 });
}
