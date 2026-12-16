import prisma from "@/lib/prisma";
import Formulario from "@/components/formulario";
import { Card } from "@heroui/react";

export const dynamic = "force-dynamic";

export default async function Inicio() {
    const posts = await prisma.post.findMany();

    return (
        <main>
            <h1> Mi blog</h1>
            <Formulario />
            {posts.map((post) => (
                <Card key={post.id}>
                    <h2>{post.titulo}</h2>
                    <p>{post.contenido}</p>
                </Card>
            ))}
        </main>
    );
}