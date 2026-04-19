'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, Sparkles, Users, Star, Award, Plus, ArrowRight } from 'lucide-react';
import MentorCard from '@/components/mentors/hub/MentorCard';
import { MOCK_MENTORS, MENTOR_CATEGORIES } from '@/lib/mentors/constants';

export default function MentorHubPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<'all' | 'budget' | 'mid' | 'premium'>('all');

  const filteredMentors = useMemo(() => {
    return MOCK_MENTORS.filter((m) => {
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const match = m.name.toLowerCase().includes(q) || m.title.toLowerCase().includes(q) || m.expertise.some((e) => e.toLowerCase().includes(q));
        if (!match) return false;
      }
      if (selectedCategory !== 'all' && !m.categories.includes(selectedCategory)) return false;
      if (priceRange !== 'all') {
        const price = m.pricing.deepDive.price;
        if (priceRange === 'budget' && price > 50) return false;
        if (priceRange === 'mid' && (price < 50 || price > 80)) return false;
        if (priceRange === 'premium' && price < 80) return false;
      }
      return true;
    });
  }, [searchQuery, selectedCategory, priceRange]);

  const featuredMentors = MOCK_MENTORS.filter((m) => m.isFeatured);
  const totalSessions = MOCK_MENTORS.reduce((sum, m) => sum + m.totalSessions, 0);
  const avgRating = (MOCK_MENTORS.reduce((sum, m) => sum + m.rating, 0) / MOCK_MENTORS.length).toFixed(1);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0 }}>
            Find Your Mentor
          </h1>
          <p style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-1)' }}>
            Connect with experts to accelerate your career growth
          </p>
        </div>
        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
          <Link href="/my-mentors" style={{
            display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
            padding: 'var(--space-3) var(--space-4)',
            background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)',
            border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
            fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)',
            textDecoration: 'none',
          }}>
            My Mentors
          </Link>
          <Link href="/mentors/become" style={{
            display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
            padding: 'var(--space-3) var(--space-5)',
            background: 'var(--color-primary)', color: 'white',
            borderRadius: 'var(--radius-lg)', textDecoration: 'none',
            fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
          }}>
            <Plus size={16} /> Become a Mentor
          </Link>
        </div>
      </div>

      {/* Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-3)' }}>
        {[
          { label: 'Active Mentors', value: MOCK_MENTORS.length, icon: Users, color: 'var(--color-primary)' },
          { label: 'Categories', value: MENTOR_CATEGORIES.length, icon: Award, color: 'var(--color-cyan)' },
          { label: 'Avg Rating', value: avgRating, icon: Star, color: 'var(--color-amber)' },
          { label: 'Sessions Done', value: `${totalSessions}+`, icon: Sparkles, color: 'var(--color-green)' },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} style={{
              display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
              padding: 'var(--space-4)', background: 'var(--color-bg-primary)',
              border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)',
            }}>
              <Icon size={18} style={{ color: stat.color, flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', lineHeight: 1 }}>{stat.value}</div>
                <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', marginTop: '2px' }}>{stat.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* AI Match Banner */}
      <div style={{
        background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)',
        borderRadius: 'var(--radius-xl)',
        padding: 'var(--space-6)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        color: 'white',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
          <div style={{
            width: '56px', height: '56px',
            background: 'rgba(255,255,255,0.2)', borderRadius: 'var(--radius-xl)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Sparkles size={28} />
          </div>
          <div>
            <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-bold)', margin: 0 }}>
              Find Your Perfect Mentor in 60 Seconds
            </h2>
            <p style={{ fontSize: 'var(--font-size-sm)', opacity: 0.9, margin: 0, marginTop: '4px' }}>
              Take our AI-powered quiz and get personalized recommendations
            </p>
          </div>
        </div>
        <button type="button" style={{
          display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
          padding: 'var(--space-3) var(--space-5)',
          background: 'white', color: 'var(--color-primary)',
          border: 'none', borderRadius: 'var(--radius-lg)',
          fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
          cursor: 'pointer',
        }}>
          Take AI Match Quiz <ArrowRight size={16} />
        </button>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
        {/* Categories */}
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <button type="button" onClick={() => setSelectedCategory('all')} style={{
            padding: '6px 14px', background: selectedCategory === 'all' ? 'var(--color-primary)' : 'var(--color-bg-primary)',
            color: selectedCategory === 'all' ? 'white' : 'var(--color-text-primary)',
            border: '1px solid', borderColor: selectedCategory === 'all' ? 'var(--color-primary)' : 'var(--color-border)',
            borderRadius: 'var(--radius-full)', cursor: 'pointer',
            fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-medium)',
          }}>
            All
          </button>
          {MENTOR_CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setSelectedCategory(cat.value)}
              style={{
                display: 'flex', alignItems: 'center', gap: '4px',
                padding: '6px 14px',
                background: selectedCategory === cat.value ? 'var(--color-primary)' : 'var(--color-bg-primary)',
                color: selectedCategory === cat.value ? 'white' : 'var(--color-text-primary)',
                border: '1px solid', borderColor: selectedCategory === cat.value ? 'var(--color-primary)' : 'var(--color-border)',
                borderRadius: 'var(--radius-full)', cursor: 'pointer',
                fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-medium)',
              }}
            >
              <span>{cat.icon}</span> {cat.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
          padding: 'var(--space-2) var(--space-3)',
          border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
          background: 'var(--color-bg-primary)',
        }}>
          <Search size={14} style={{ color: 'var(--color-text-tertiary)' }} />
          <input
            type="text"
            placeholder="Search mentors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              border: 'none', outline: 'none', background: 'transparent',
              fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', width: '200px',
            }}
          />
        </div>
      </div>

      {/* Featured Mentors */}
      {selectedCategory === 'all' && !searchQuery && featuredMentors.length > 0 && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-3)' }}>
            <Star size={16} style={{ color: 'var(--color-amber)' }} fill="var(--color-amber)" />
            <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
              Featured Mentors
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)' }}>
            {featuredMentors.map((mentor) => (
              <MentorCard key={mentor.id} mentor={mentor} />
            ))}
          </div>
        </div>
      )}

      {/* All Mentors */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-3)' }}>
          <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
            All Mentors <span style={{ color: 'var(--color-text-tertiary)', fontWeight: 'var(--font-weight-regular)' }}>· {filteredMentors.length}</span>
          </span>
        </div>
        {filteredMentors.length === 0 ? (
          <div style={{
            padding: 'var(--space-10)', textAlign: 'center',
            background: 'var(--color-bg-primary)',
            border: '1px dashed var(--color-border)',
            borderRadius: 'var(--radius-xl)',
          }}>
            <Users size={40} style={{ color: 'var(--color-text-tertiary)', margin: '0 auto var(--space-4)' }} />
            <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-2)' }}>
              No mentors found
            </h3>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: 0 }}>
              Try adjusting your filters or search query
            </p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)' }}>
            {filteredMentors.map((mentor) => (
              <MentorCard key={mentor.id} mentor={mentor} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
