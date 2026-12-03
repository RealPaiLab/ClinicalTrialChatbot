import { Link, Page, Text, View } from '@react-pdf/renderer';
import { BRAND, EMPTY_VALUE, PRINT_DOC, statusLabel } from '@/components/export/pdf/copy';
import PdfFact from '@/components/export/pdf/PdfFact';
import PdfRichText from '@/components/export/pdf/PdfRichText';
import PdfSection from '@/components/export/pdf/PdfSection';
import PdfStatusFact from '@/components/export/pdf/PdfStatusFact';
import { styles } from '@/components/export/pdf/theme';
import { AGENT_NAME } from '@/constants/chat';
import {
  formatPhases,
  normalizeStatus,
  primarySite,
  publicTrialId,
  sitePlace,
  trialFullTitle,
  uniqueCancerTypes,
} from '@/lib/trial';
import type { Trial } from '@/types/trial';

interface PdfTrialPagesProps {
  trial: Trial;
  generatedOn: string;
  dataUpdatedOn: string | null;
}

function PdfTrialPages({ trial, generatedOn, dataUpdatedOn }: PdfTrialPagesProps) {
  const title = trialFullTitle(trial);
  const place = sitePlace(primarySite(trial));
  const id = publicTrialId(trial);
  const cancerTypes = uniqueCancerTypes(trial).join(', ');

  return (
    <Page size="LETTER" style={styles.page}>
      <View style={styles.footerRule} fixed />
      <Text style={styles.footerBrand} fixed>
        {BRAND}
      </Text>
      <Text
        style={styles.footerPage}
        fixed
        render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`}
      />
      <View style={styles.rail} fixed>
        <Text style={styles.railText}>{AGENT_NAME.toUpperCase()}</Text>
      </View>

      <View style={styles.mast}>
        <View>
          <Text style={styles.eyebrow}>{PRINT_DOC.eyebrow.toUpperCase()}</Text>
          <Text style={styles.mastBrand}>{BRAND}</Text>
        </View>
        <Text style={styles.mastMeta}>
          {PRINT_DOC.generatedLabel} {generatedOn}
        </Text>
        <View style={styles.mastTail} />
      </View>

      <View>
        {id && <Text style={styles.nct}>{id}</Text>}
        <Text style={styles.title}>{title}</Text>
      </View>

      <View style={styles.facts}>
        <View style={styles.factRowDivided}>
          <PdfStatusFact trial={trial} />
          <PdfFact label="Phase" value={formatPhases(trial.phases) || EMPTY_VALUE} />
          <PdfFact label="Location" value={place || EMPTY_VALUE} last />
        </View>
        <View style={styles.factRow}>
          <PdfFact label="Cancer type" value={cancerTypes || EMPTY_VALUE} />
          <PdfFact label="Treatment" value={trial.treatmentTypeNames.join(', ') || EMPTY_VALUE} />
          <PdfFact label="Sites" value={String(trial.sites.length || EMPTY_VALUE)} last />
        </View>
      </View>

      {trial.descriptionEn && (
        <PdfSection label={PRINT_DOC.aboutLabel}>
          <PdfRichText text={trial.descriptionEn} />
        </PdfSection>
      )}

      {trial.inclusionCriteriaEn && (
        <PdfSection label={PRINT_DOC.inclusionLabel}>
          <PdfRichText text={trial.inclusionCriteriaEn} />
        </PdfSection>
      )}

      {trial.exclusionCriteriaEn && (
        <PdfSection label={PRINT_DOC.exclusionLabel}>
          <PdfRichText text={trial.exclusionCriteriaEn} />
        </PdfSection>
      )}

      {trial.sites.length > 0 && (
        <PdfSection label={`${PRINT_DOC.sitesLabel} (${trial.sites.length})`}>
          {trial.sites.map((siteEntry, index) => {
            const status = normalizeStatus(siteEntry.state);
            return (
              <View key={`${siteEntry.nameEn}-${index}`} style={styles.site} wrap={false}>
                <Text style={styles.siteName}>{siteEntry.nameEn}</Text>
                <Text style={styles.siteMeta}>
                  {sitePlace(siteEntry) || siteEntry.address || EMPTY_VALUE}
                  {status ? ` · ${statusLabel(status)}` : ''}
                </Text>
              </View>
            );
          })}
        </PdfSection>
      )}

      <View style={styles.closing} wrap={false}>
        <Text>
          {PRINT_DOC.footerLead}{' '}
          <Link src={window.location.origin} style={styles.link}>
            {window.location.origin}
          </Link>
        </Text>
        {dataUpdatedOn && (
          <Text>
            {PRINT_DOC.dataCheckpoint} {dataUpdatedOn}
          </Text>
        )}
      </View>
    </Page>
  );
}

export default PdfTrialPages;
