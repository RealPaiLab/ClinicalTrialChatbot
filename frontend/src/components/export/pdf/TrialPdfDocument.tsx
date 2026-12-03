import { Document } from '@react-pdf/renderer';
import { BRAND, englishDate } from '@/components/export/pdf/copy';
import PdfTrialPages from '@/components/export/pdf/PdfTrialPages';
import type { Trial } from '@/types/trial';

interface TrialPdfDocumentProps {
  trials: Trial[];
  dataPublishedAt: string | null;
}

function TrialPdfDocument({ trials, dataPublishedAt }: TrialPdfDocumentProps) {
  const generatedOn = englishDate(new Date().toISOString());
  const dataUpdatedOn = dataPublishedAt === null ? null : englishDate(dataPublishedAt);

  return (
    <Document title={BRAND} author={BRAND}>
      {trials.map((trial) => (
        <PdfTrialPages
          key={trial.trialRef}
          trial={trial}
          generatedOn={generatedOn}
          dataUpdatedOn={dataUpdatedOn}
        />
      ))}
    </Document>
  );
}

export default TrialPdfDocument;
