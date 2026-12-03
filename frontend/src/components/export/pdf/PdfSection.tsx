import type { ReactNode } from 'react';
import { Text, View } from '@react-pdf/renderer';
import { SECTION_MIN_SPACE } from '@/components/export/pdf/copy';
import { styles } from '@/components/export/pdf/theme';

interface PdfSectionProps {
  label: string;
  children: ReactNode;
}

function PdfSection({ label, children }: PdfSectionProps) {
  return (
    <View style={styles.section} wrap>
      <View style={styles.sectionHead} minPresenceAhead={SECTION_MIN_SPACE}>
        <Text style={styles.sectionTitle}>{label.toUpperCase()}</Text>
        <View style={styles.sectionAccent} />
      </View>
      {children}
    </View>
  );
}

export default PdfSection;
