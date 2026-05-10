"use server";

import { db } from "@/db";
import { users, artistProfiles, releases, tracks, wallets } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

/**
 * Função para criar ou obter um Artista de teste.
 * Em produção, o Firebase UID virá do token de sessão.
 */
export async function getOrInitializeUser(firebaseUid = "test-user-123", email = "artista@divooline.com") {
  // 1. Procurar Utilizador
  let user = await db.query.users.findFirst({
    where: eq(users.firebaseUid, firebaseUid),
    with: {
      artistProfile: true,
    }
  });

  // 2. Se não existir, criar Mock Inicial (Signup)
  if (!user) {
    const [newUser] = await db.insert(users).values({
      firebaseUid,
      email,
      plan: "pro",
    }).returning();

    const [newProfile] = await db.insert(artistProfiles).values({
      userId: newUser.id,
      name: "Novo Artista",
      slug: "novo-artista-" + Math.floor(Math.random() * 1000),
      genre: "Afrobeat",
      bio: "Pronto para distribuir com a Divooline.",
    }).returning();

    // Criar carteira vazia
    await db.insert(wallets).values({
      artistId: newProfile.id,
      balanceKz: "0.00"
    });

    user = { ...newUser, artistProfile: newProfile };
  }

  return user;
}

/**
 * Buscar Catálogo Completo do Artista
 */
export async function getArtistReleases(artistId: string) {
  return await db.query.releases.findMany({
    where: eq(releases.artistId, artistId),
    with: {
      tracks: true,
    },
    orderBy: [desc(releases.createdAt)]
  });
}

export async function createRelease(artistId: string, data: { title: string, type: string, releaseDate: string, trackTitle: string }) {
  try {
    const [newRelease] = await db.insert(releases).values({
      artistId,
      title: data.title,
      type: data.type,
      releaseDate: data.releaseDate,
      status: 'pending',
      upc: `UPC-${Math.floor(Math.random() * 1000000000)}`
    }).returning();

    await db.insert(tracks).values({
      releaseId: newRelease.id,
      title: data.trackTitle,
      trackNumber: 1,
      isrc: `ISRC-${Math.floor(Math.random() * 1000000000)}`
    });

    return { success: true, release: newRelease };
  } catch (error) {
    console.error("Error creating release:", error);
    return { success: false, error: "Falha ao criar lançamento" };
  }
}
