'use client';

import React, { useState, FormEvent } from 'react';
import { useAuth } from '@/contexts';
import { Button, Input, Card, CardContent } from '@/components/ui';
import { LayoutDashboard } from 'lucide-react';

export function LoginForm() {
  const { login, isLoading } = useAuth();
  const [email, setEmail] = useState('demo@example.com');
  const [pin, setPin] = useState('123456');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await login({ email, pin });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <div className="w-full max-w-md animate-fade-in">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary-600 text-white mb-4 shadow-lg">
            <LayoutDashboard size={32} />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Widget Dashboard</h1>
          <p className="text-gray-500 mt-2">Sign in to manage your widgets</p>
        </div>
        <Card variant="elevated" className="overflow-hidden">
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                type="email"
                label="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
              <Input
                type="password"
                label="PIN (6 digits)"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="e.g. 123456"
                minLength={6}
                maxLength={6}
                required
              />
              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}
              <Button type="submit" isLoading={isLoading} className="w-full">
                Sign In
              </Button>
            </form>
            <p className="mt-4 text-center text-xs text-gray-500">
              Demo: demo@example.com / 123456
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
