import { Text, View } from '@react-pdf/renderer';
import { EMPTY_VALUE, statusLabel } from '@/components/export/pdf/copy';
import { STATUS_COLOR, styles } from '@/components/export/pdf/theme';
import { trialStatuses } from '@/lib/trial';
import type { Trial } from '@/types/trial';

interface PdfStatusFactProps {
  trial: Trial;
}

/** Sites can be at different stages, so the cell lists every status present. */
function PdfStatusFact({ trial }: PdfStatusFactProps) {
  const statuses = trialStatuses(trial);

  return (
    <View style={styles.fact}>
      <Text style={styles.eyebrow}>STATUS</Text>
      {statuses.length === 0 ? (
        <Text style={styles.factValue}>{EMPTY_VALUE}</Text>
      ) : (
        statuses.map((status) => (
          <View key={status} style={styles.factValue}>
            <View style={[styles.dot, { backgroundColor: STATUS_COLOR[status] }]} />
            <Text>{statusLabel(status)}</Text>
          </View>
        ))
      )}
    </View>
  );
}

export default PdfStatusFact;
