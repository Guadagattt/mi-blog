import prisma from "@/lib/prisma";

export async function GET() {
    const posts = await prisma.post.findMany();
    return Response.json(posts, {status: 200});
}

export async function POST(request) {
    const datos = await request.json();

    if (!datos.titulo) {
        return Response.json({error: "Falta el titulo"}, {status: 400});

    }

    const post = await prisma.post.create ({
        data: {titulo: datos.titulo, contenido: datos.contenido}
    });
    return Response.json(post, {status: 201});
}

