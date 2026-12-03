import { Text, View } from '@react-pdf/renderer';
import { styles } from '@/components/export/pdf/theme';

interface PdfFactProps {
  label: string;
  value: string;
  last?: boolean;
}

function PdfFact({ label, value, last }: PdfFactProps) {
  return (
    <View style={last ? styles.factLast : styles.fact}>
      <Text style={styles.eyebrow}>{label.toUpperCase()}</Text>
      <Text style={styles.factValue}>{value}</Text>
    </View>
  );
}

export default PdfFact;
