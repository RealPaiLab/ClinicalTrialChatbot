import { Text, View } from '@react-pdf/renderer';
import { styles } from '@/components/export/pdf/theme';
import { parseTextBlocks } from '@/lib/textBlocks';

interface PdfRichTextProps {
  text: string | null;
}

function PdfRichText({ text }: PdfRichTextProps) {
  return (
    <>
      {parseTextBlocks(text).map((block, index) =>
        block.type === 'bullet' ? (
          <View key={index} style={styles.bulletRow}>
            <Text style={styles.bulletMark}>•</Text>
            <Text style={styles.bulletText}>{block.text}</Text>
          </View>
        ) : (
          <Text key={index} style={styles.paragraph}>
            {block.text}
          </Text>
        )
      )}
    </>
  );
}

export default PdfRichText;
