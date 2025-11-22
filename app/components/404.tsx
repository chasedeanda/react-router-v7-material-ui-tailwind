export default function NotFound() {
  throw new Response("Page not found", { status: 404 });
}
