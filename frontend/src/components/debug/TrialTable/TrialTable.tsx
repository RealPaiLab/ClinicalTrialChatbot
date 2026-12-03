import { Fragment, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import CancerTypesCell from '@/components/debug/CancerTypesCell/CancerTypesCell';
import StatusCell from '@/components/debug/StatusCell/StatusCell';
import TrialDetail from '@/components/debug/TrialDetail/TrialDetail';
import { formatPhases, trialTitle } from '@/lib/trial';
import { cn } from '@/lib/utils';
import type { Trial } from '@/types/trial';

interface TrialTableProps {
  trials: Trial[];
}

function TrialTable({ trials }: TrialTableProps) {
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  const toggle = (trialRef: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(trialRef)) next.delete(trialRef);
      else next.add(trialRef);
      return next;
    });
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-8" />
          <TableHead>NCT</TableHead>
          <TableHead>Title</TableHead>
          <TableHead>Phases</TableHead>
          <TableHead>Cancer types</TableHead>
          <TableHead className="text-right">Sites</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {trials.map((trial) => {
          const isOpen = expanded.has(trial.trialRef);
          return (
            <Fragment key={trial.trialRef}>
              <TableRow
                aria-expanded={isOpen}
                onClick={() => toggle(trial.trialRef)}
                className="cursor-pointer"
              >
                <TableCell>
                  <ChevronRight
                    className={cn(
                      'text-muted-foreground size-4 transition-transform',
                      isOpen && 'rotate-90'
                    )}
                  />
                </TableCell>
                <TableCell className="font-mono text-xs">{trial.trialRef}</TableCell>
                <TableCell className="max-w-[22rem] whitespace-normal">
                  {trialTitle(trial)}
                </TableCell>
                <TableCell className="text-muted-foreground text-xs">
                  {trial.phases.length ? formatPhases(trial.phases) : '—'}
                </TableCell>
                <TableCell className="whitespace-normal">
                  <CancerTypesCell trial={trial} />
                </TableCell>
                <TableCell className="text-right tabular-nums">{trial.sites.length}</TableCell>
                <TableCell>
                  <StatusCell trial={trial} />
                </TableCell>
              </TableRow>
              {isOpen && (
                <TableRow className="hover:bg-transparent">
                  <TableCell colSpan={7} className="p-0">
                    <TrialDetail trial={trial} />
                  </TableCell>
                </TableRow>
              )}
            </Fragment>
          );
        })}
      </TableBody>
    </Table>
  );
}

export default TrialTable;
