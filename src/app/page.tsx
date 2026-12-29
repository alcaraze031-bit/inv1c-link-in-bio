import { Suspense } from 'react'
import { supabase } from '@/lib/supabase'
import HologramBackdrop from '@/components/HologramBackdrop'
import ReactiveLink from '@/components/ReactiveLink'
import ContactDropdown from '@/components/ContactDropdown'

async function LinkBioContent() {
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .limit(1)
    .single()

  const { data: links } = await supabase
    .from('social_links')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true })

  const { data: blocks } = await supabase
    .from('blocks')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true })

  const avatarSrc = profile?.avatar_url || '/logo-ic.png'
  const filteredLinks = (links || []).filter(
    (link) =>
      !/correo|email|mail/i.test(link.title || '') &&
      !(link.url || '').startsWith('mailto:')
  )

  return (
    <div className="relative z-10 w-full max-w-md flex flex-col items-center gap-6">
      <div className="ic-glitch-hover relative w-28 h-28 rounded-2xl bg-neutral-950/90 border border-red-500/50 shadow-[0_0_38px_rgba(239,68,68,0.32)] overflow-hidden flex items-center justify-center">
        <img
          src={avatarSrc}
          alt={profile?.display_name || 'Inv1c'}
          className="ic-glitch-layer w-full h-full object-cover"
        />
      </div>

      <div className="text-center space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-white drop-shadow-[0_0_14px_rgba(239,68,68,0.35)]">
          {profile?.display_name || 'Inv1c'}
        </h1>
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-red-300/80">
          @{profile?.username || 'Inv1c'}
        </p>
        {profile?.bio && (
          <p className="text-sm pt-2 font-display ic-bio-shimmer tracking-[0.06em]">
            {profile.bio}
          </p>
        )}
      </div>

      {filteredLinks.length > 0 && (
        <div className="w-full flex flex-col gap-3">
          {filteredLinks.map((link, idx) => (
            <ReactiveLink
              key={link.id}
              href={link.url}
              external={!link.url.startsWith('mailto:')}
              variant="social"
              indexLabel={String(idx + 1).padStart(2, '0')}
              className="w-full py-4 px-5 text-white font-display uppercase tracking-[0.14em] text-xs sm:text-sm"
            >
              <span>{link.platform || link.title}</span>
            </ReactiveLink>
          ))}
        </div>
      )}

      <div className="w-full mt-5 mb-1 flex items-center gap-3">
        <span className="h-px flex-1 bg-red-500/30" />
        <h2 className="font-display text-xs uppercase tracking-[0.24em] text-red-200/90">
          Buy the plug
        </h2>
        <span className="h-px flex-1 bg-red-500/30" />
      </div>

      <div className="w-full flex flex-col gap-3 mb-6">
        {blocks && blocks.length > 0 ? (
          blocks.map((block, idx) => {
            if (block.type === 'divider') {
              return (
                <div
                  key={block.id}
                  className="pt-4 pb-1 text-center text-xs uppercase tracking-widest text-red-300/70 font-semibold"
                >
                  {block.title}
                </div>
              )
            }

            if (block.url) {
              return (
                <ReactiveLink
                  key={block.id}
                  href={block.url}
                  external={true}
                  variant={block.is_featured ? 'featured' : 'action'}
                  indexLabel={`P${idx + 1}`}
                  className="w-full py-4 px-5 text-white"
                >
                  <div className="flex flex-col items-center">
                    <span className="font-display uppercase tracking-[0.14em] text-xs sm:text-sm font-semibold">
                      {block.title}
                    </span>
                    {block.subtitle && (
                      <span
                        className={`text-xs mt-0.5 ${
                          block.is_featured ? 'text-red-100/95' : 'text-neutral-300/80'
                        }`}
                      >
                        {block.subtitle}
                      </span>
                    )}
                  </div>
                </ReactiveLink>
              )
            }

            return (
              <div
                key={block.id}
                className="w-full py-3.5 px-5 rounded-xl bg-neutral-950/75 backdrop-blur-md border border-red-500/25 text-center"
              >
                <div className="font-semibold text-sm">{block.title}</div>
                {block.subtitle && (
                  <div className="text-xs text-neutral-400 mt-0.5">
                    {block.subtitle}
                  </div>
                )}
              </div>
            )
          })
        ) : (
          <div className="text-center text-sm text-neutral-400 border border-dashed border-red-500/30 rounded-xl p-6 bg-neutral-950/60">
            No hay bloques activos todavía en la tabla blocks.
          </div>
        )}
      </div>

      {filteredLinks.length > 0 && (
        <div className="w-full mt-3">
          <ContactDropdown />
        </div>
      )}
    </div>
  )
}

export default function Home() {
  return (
    <main className="relative min-h-screen text-white flex flex-col items-center py-16 px-4 overflow-x-hidden">
      <HologramBackdrop />
      <Suspense
        fallback={
          <div className="relative z-10 text-sm text-red-200/80">
            Cargando perfil...
          </div>
        }
      >
        <LinkBioContent />
      </Suspense>
    </main>
  )
}
