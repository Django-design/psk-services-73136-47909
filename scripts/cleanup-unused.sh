#!/usr/bin/env bash
# Removes files left over from the old site (old pages, old components and the unrelated stock photos).
# Safe by default: it only PRINTS what it would do. Run with --apply to delete.
#   bash scripts/cleanup-unused.sh          (preview)
#   bash scripts/cleanup-unused.sh --apply  (delete)
set -u
APPLY=0; [ "${1:-}" = "--apply" ] && APPLY=1

UNUSED=(
  src/pages/HireFor.tsx
  src/pages/Services.tsx
  src/data/hireCountries.ts
  src/components/ManpowerInquiryForm.tsx
  src/components/HeroSection.tsx
  src/components/TrustBar.tsx
  src/components/ServiceCard.tsx
  src/components/CaseStudies.tsx
  src/components/BlogPost.tsx
  src/components/TestimonialCard.tsx
)

# Anything still importing one of the files above (ignoring the files themselves)?
PATTERN='(pages/Services|pages/HireFor|data/hireCountries|ManpowerInquiryForm|components/HeroSection|components/TrustBar|components/ServiceCard|components/CaseStudies|components/BlogPost|components/TestimonialCard)["'"'"']|\./(Services|HireFor|HeroSection|TrustBar|ServiceCard|CaseStudies|BlogPost|TestimonialCard)["'"'"']'
EXCLUDES=(); for f in "${UNUSED[@]}"; do EXCLUDES+=(--exclude="$(basename "$f")"); done
REFS=$(grep -rEn "${EXCLUDES[@]}" "$PATTERN" src 2>/dev/null || true)
if [ -n "$REFS" ]; then
  echo "STOP: these files still import something slated for removal. Fix them first:"; echo "$REFS"; exit 1
fi

for f in "${UNUSED[@]}"; do
  [ -e "$f" ] || continue
  if [ $APPLY -eq 1 ]; then rm "$f" && echo "deleted $f"; else echo "would delete $f"; fi
done

# Old photos: only removed when nothing outside the deleted files still points at them.
IMG_REFS=$(grep -rEn "${EXCLUDES[@]}" "lovable-uploads" src index.html 2>/dev/null || true)
if [ -d public/lovable-uploads ]; then
  if [ -n "$IMG_REFS" ]; then
    echo "KEEPING public/lovable-uploads: still referenced by:"; echo "$IMG_REFS"
  elif [ $APPLY -eq 1 ]; then rm -r public/lovable-uploads && echo "deleted public/lovable-uploads"
  else echo "would delete public/lovable-uploads"; fi
fi
[ $APPLY -eq 0 ] && echo && echo "Preview only. Re-run with --apply to delete."
exit 0
