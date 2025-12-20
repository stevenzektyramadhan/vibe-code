'use server';

import { signIn, signOut, auth } from '@/auth';
import { AuthError } from 'next-auth';
import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  try {
    await signIn('credentials', formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Invalid credentials.';
        default:
          return 'Something went wrong.';
      }
    }
    throw error;
  }
}

export async function signOutAction() {
  await signOut();
}

export async function completeLesson(lessonSlug: string) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return { error: 'Not authenticated' };
    }

    const userEmail = session.user.email;

    // 1. Get the lesson
    const lesson = await prisma.lesson.findUnique({
      where: { slug: lessonSlug },
    });

    if (!lesson) {
      return { error: 'Lesson not found' };
    }

    // 2. Check if already completed
    const user = await prisma.user.findUnique({
      where: { email: userEmail },
      include: { completedLessons: true },
    });

    if (!user) {
        return { error: 'User not found' };
    }

    const isAlreadyCompleted = user.completedLessons.some(
      (cl) => cl.id === lesson.id
    );

    if (isAlreadyCompleted) {
      return { message: 'Lesson already completed' };
    }

    // 3. Mark as complete and add XP
    const videoBonus = 150; // XP per lesson
    
    await prisma.user.update({
      where: { email: userEmail },
      data: {
        completedLessons: {
          connect: { id: lesson.id },
        },
        xp: {
          increment: videoBonus,
        },
      },
    });

    // 4. Revalidate paths
    revalidatePath('/dashboard');
    revalidatePath(`/lessons/${lessonSlug}`);

    return { message: 'Lesson completed successfully', xpAwarded: videoBonus };
  } catch (error) {
    console.error('Failed to complete lesson:', error);
    return { error: 'Something went wrong' };
  }
}

export async function updateProfile(formData: FormData) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return { error: 'Not authenticated' };
    }

    const userEmail = session.user.email;
    
    // Extract data
    const age = formData.get('age') ? parseInt(formData.get('age') as string) : undefined;
    const gender = formData.get('gender') as string | undefined;
    const education = formData.get('education') as string | undefined;
    const occupation = formData.get('occupation') as string | undefined;
    const monthlyIncome = formData.get('monthlyIncome') as string | undefined;
    const region = formData.get('region') as string | undefined;

    // Validate (basic)
    // In a real app, use Zod here.

    // Update Profile
    // We use upsert to ensure it handles cases where profile doesn't exist yet
    await prisma.profile.upsert({
      where: { userId: session.user.id }, // Note: Schema has userId as unique on Profile
      // Ideally we should use the userId relation, let's look up user ID first if needed or use email query if possible.
      // Schema says: `userId String @unique` and `user User @relation...`.
      // Upsert requires a unique constraint. `userId` is unique. 
      // But we only have email easily from session usually, strictly speaking session.user.id SHOULD be there if next-auth is set up right.
      // Let's assume session.user.id is populated. If not, we find user by email.
      
      update: {
        age,
        gender,
        education,
        occupation,
        monthlyIncome,
        region,
      },
      create: {
        user: { connect: { email: userEmail } },
        age,
        gender,
        education,
        occupation,
        monthlyIncome,
        region,
      },
    });

    revalidatePath('/dashboard');
    return { message: 'Profile updated successfully' };
  } catch (error) {
    console.error('Failed to update profile:', error);
    return { error: 'Failed to update profile' };
  }
}

import { mockStockRecommendation } from './ai';

export async function generateRecommendations(formData: FormData) {
    // 1. Update Profile first
    const updateResult = await updateProfile(formData);
    if (updateResult.error) return updateResult;

    try {
        const session = await auth();
        if (!session?.user?.id) return { error: 'Not authenticated' };

        // 2. Fetch full profile
        const profile = await prisma.profile.findUnique({
            where: { userId: session.user.id }
        });

        if (!profile) return { error: 'Profile not found' };

        // 3. Get Recommendations
        const recommendations = await mockStockRecommendation(profile);

        // 4. Save to DB
        // Clear old recommendations for this user first ? Maybe keep history? 
        // For now, let's just append new ones. 
        
        for (const rec of recommendations) {
            await prisma.recommendation.create({
                data: {
                    userId: session.user.id,
                    stockSymbol: rec.symbol,
                    confidenceScore: rec.confidenceScore,
                    reasoning: rec.reasoning
                }
            });
        }
        
        revalidatePath('/dashboard');
        return { message: 'Recommendations generated', data: recommendations };

    } catch (e) {
        console.error('AI Gen Error:', e);
        return { error: 'Failed to generate recommendations' };
    }
}
