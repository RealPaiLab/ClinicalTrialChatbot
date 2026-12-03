import SiteStatusBadge from '@/components/debug/SiteStatusBadge/SiteStatusBadge';
import { sitePlace } from '@/lib/trial';
import type { Trial } from '@/types/trial';

interface SitesListProps {
  trial: Trial;
}

function SitesList({ trial }: SitesListProps) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-eyebrow text-muted-foreground">Sites ({trial.sites.length})</p>
      <ul className="flex flex-col gap-1.5">
        {trial.sites.map((site, index) => {
          const place = sitePlace(site);
          return (
            <li
              key={`${site.nameEn}-${index}`}
              className="flex flex-wrap items-center gap-x-1.5 text-sm"
            >
              <span className="font-medium">{site.nameEn}</span>
              {place && <span className="text-muted-foreground">· {place}</span>}
              {site.state && <SiteStatusBadge state={site.state} />}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default SitesList;
