const installerUrl =
  "https://raw.githubusercontent.com/urunsiyabend/SiyoCompiler/master/install.sh";

export const dynamic = "force-static";

export function GET() {
  return Response.redirect(installerUrl, 307);
}
