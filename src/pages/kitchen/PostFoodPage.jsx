import React from 'react';
import { KitchenLayout } from '../../components/kitchen/KitchenLayout';
import { PostFoodForm } from '../../components/kitchen/PostFoodForm';

/**
 * Kitchen Post Food page for publishing surplus meals.
 */
export function PostFoodPage({ onSignOut }) {
  return (
    <KitchenLayout pageTitle="Post Food" onSignOut={onSignOut}>
      <div className="space-y-6">
        <div className="rounded-2xl border border-[#166534]/12 bg-white p-5 shadow-soft sm:p-6">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-[#052E16]">
            Share Surplus Food
          </h2>
          <p className="mt-1 text-sm text-[#6B7280]">
            Help us connect your surplus food with communities that need it.
          </p>
        </div>

        <PostFoodForm />
      </div>
    </KitchenLayout>
  );
}
