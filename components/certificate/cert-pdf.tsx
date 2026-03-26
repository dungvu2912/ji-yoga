import { Document, Page, Text, View, StyleSheet, Font } from '@react-pdf/renderer'

type CertPdfProps = {
  studentName: string
  cohortName: string
  cohortStartDate: string
  cohortEndDate: string
  certNumber: string
  issuedDate: string
  verifyUrl: string
  template: 'elegant' | 'minimal' | 'bold'
}

const colors = {
  primary: '#2D6A4F',
  gold: '#D4A373',
  cream: '#FBF8F4',
  charcoal: '#1F2937',
  muted: '#6B7280',
  white: '#FFFFFF',
  black: '#000000',
}

const elegantStyles = StyleSheet.create({
  page: {
    backgroundColor: colors.cream,
    padding: 40,
    position: 'relative',
  },
  border: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
    bottom: 20,
    borderWidth: 2,
    borderColor: colors.gold,
    borderStyle: 'solid',
  },
  innerBorder: {
    position: 'absolute',
    top: 24,
    left: 24,
    right: 24,
    bottom: 24,
    borderWidth: 0.5,
    borderColor: colors.gold,
    borderStyle: 'solid',
  },
  header: {
    alignItems: 'center',
    marginTop: 20,
  },
  brandName: {
    fontSize: 18,
    fontWeight: 'semibold',
    color: colors.primary,
    letterSpacing: 4,
    marginTop: 12,
  },
  subtitle: {
    fontSize: 11,
    color: colors.muted,
    letterSpacing: 2,
    marginTop: 4,
  },
  divider: {
    width: 200,
    height: 1,
    backgroundColor: colors.gold,
    alignSelf: 'center',
    marginVertical: 24,
  },
  body: {
    alignItems: 'center',
    marginTop: 16,
  },
  certLabel: {
    fontSize: 12,
    color: colors.muted,
    fontStyle: 'italic',
  },
  studentName: {
    fontSize: 36,
    color: colors.primary,
    marginTop: 8,
    textAlign: 'center',
  },
  completionText: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 8,
    textAlign: 'center',
  },
  programName: {
    fontSize: 16,
    fontWeight: 'semibold',
    color: colors.charcoal,
    letterSpacing: 2,
    marginTop: 4,
    textAlign: 'center',
  },
  dateRange: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 4,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 40,
    paddingHorizontal: 40,
  },
  footerText: {
    fontSize: 11,
    color: colors.charcoal,
  },
  sealContainer: {
    alignItems: 'center',
  },
  seal: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sealText: {
    fontSize: 8,
    color: colors.gold,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  signature: {
    alignItems: 'center',
    marginTop: 24,
  },
  signatureLine: {
    width: 180,
    height: 1,
    backgroundColor: colors.charcoal,
    marginBottom: 6,
  },
  signatureName: {
    fontSize: 10,
    color: colors.charcoal,
    textAlign: 'center',
  },
  verifyUrl: {
    fontSize: 8,
    color: colors.muted,
    textAlign: 'center',
    position: 'absolute',
    bottom: 30,
    left: 0,
    right: 0,
  },
})

const minimalStyles = StyleSheet.create({
  page: {
    backgroundColor: colors.white,
    padding: 60,
  },
  header: {
    alignItems: 'center',
    marginTop: 20,
  },
  brandName: {
    fontSize: 16,
    fontWeight: 'semibold',
    color: colors.charcoal,
    letterSpacing: 6,
  },
  subtitle: {
    fontSize: 10,
    color: colors.muted,
    letterSpacing: 3,
    marginTop: 4,
  },
  divider: {
    width: 60,
    height: 2,
    backgroundColor: colors.charcoal,
    alignSelf: 'center',
    marginVertical: 30,
  },
  body: {
    alignItems: 'center',
  },
  certLabel: {
    fontSize: 11,
    color: colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 3,
  },
  studentName: {
    fontSize: 32,
    color: colors.charcoal,
    marginTop: 12,
    textAlign: 'center',
  },
  completionText: {
    fontSize: 12,
    color: colors.muted,
    marginTop: 10,
    textAlign: 'center',
  },
  programName: {
    fontSize: 14,
    fontWeight: 'semibold',
    color: colors.charcoal,
    letterSpacing: 2,
    marginTop: 4,
  },
  dateRange: {
    fontSize: 12,
    color: colors.muted,
    marginTop: 4,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 50,
    paddingHorizontal: 20,
  },
  footerText: { fontSize: 10, color: colors.charcoal },
  sealContainer: { alignItems: 'center' },
  seal: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.charcoal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sealText: { fontSize: 7, color: colors.charcoal, fontWeight: 'bold', textAlign: 'center' },
  signature: { alignItems: 'center', marginTop: 30 },
  signatureLine: { width: 150, height: 0.5, backgroundColor: colors.charcoal, marginBottom: 6 },
  signatureName: { fontSize: 9, color: colors.charcoal, textAlign: 'center' },
  verifyUrl: { fontSize: 7, color: colors.muted, textAlign: 'center', position: 'absolute', bottom: 30, left: 0, right: 0 },
})

const boldStyles = StyleSheet.create({
  page: {
    backgroundColor: colors.primary,
    padding: 50,
  },
  header: {
    alignItems: 'center',
    marginTop: 20,
  },
  brandName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.white,
    letterSpacing: 5,
  },
  subtitle: {
    fontSize: 11,
    color: colors.gold,
    letterSpacing: 2,
    marginTop: 4,
  },
  divider: {
    width: 240,
    height: 2,
    backgroundColor: colors.gold,
    alignSelf: 'center',
    marginVertical: 24,
  },
  body: {
    alignItems: 'center',
    marginTop: 10,
  },
  certLabel: {
    fontSize: 13,
    color: colors.gold,
    fontStyle: 'italic',
  },
  studentName: {
    fontSize: 38,
    color: colors.white,
    marginTop: 10,
    textAlign: 'center',
  },
  completionText: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 8,
    textAlign: 'center',
  },
  programName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.gold,
    letterSpacing: 2,
    marginTop: 4,
    textAlign: 'center',
  },
  dateRange: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 4,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 40,
    paddingHorizontal: 30,
  },
  footerText: { fontSize: 11, color: colors.white },
  sealContainer: { alignItems: 'center' },
  seal: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sealText: { fontSize: 8, color: colors.gold, fontWeight: 'bold', textAlign: 'center' },
  signature: { alignItems: 'center', marginTop: 24 },
  signatureLine: { width: 180, height: 1, backgroundColor: colors.gold, marginBottom: 6 },
  signatureName: { fontSize: 10, color: colors.white, textAlign: 'center' },
  verifyUrl: { fontSize: 8, color: 'rgba(255,255,255,0.5)', textAlign: 'center', position: 'absolute', bottom: 30, left: 0, right: 0 },
})

const templateStyles = {
  elegant: elegantStyles,
  minimal: minimalStyles,
  bold: boldStyles,
}

export default function CertPdf({
  studentName,
  cohortName,
  cohortStartDate,
  cohortEndDate,
  certNumber,
  issuedDate,
  verifyUrl,
  template,
}: CertPdfProps) {
  const s = templateStyles[template]

  return (
    <Document>
      <Page size="A4" orientation="landscape" style={s.page}>
        {template === 'elegant' && (
          <>
            <View style={elegantStyles.border} />
            <View style={elegantStyles.innerBorder} />
          </>
        )}

        <View style={s.header}>
          <Text style={s.brandName}>MY TRẦM YOGA</Text>
          <Text style={s.subtitle}>Yoga Teacher Training</Text>
        </View>

        <View style={s.divider} />

        <View style={s.body}>
          <Text style={s.certLabel}>Chứng nhận</Text>
          <Text style={s.studentName}>{studentName}</Text>
          <Text style={s.completionText}>
            đã hoàn thành xuất sắc chương trình
          </Text>
          <Text style={s.programName}>YOGA TEACHER TRAINING 200 GIỜ</Text>
          <Text style={s.dateRange}>
            {cohortStartDate} – {cohortEndDate}
          </Text>
        </View>

        <View style={s.divider} />

        <View style={s.footerRow}>
          <View>
            <Text style={s.footerText}>Ngày cấp: {issuedDate}</Text>
          </View>
          <View style={s.sealContainer}>
            <View style={s.seal}>
              <Text style={s.sealText}>YTT{'\n'}200h</Text>
            </View>
          </View>
          <View>
            <Text style={s.footerText}>Số: {certNumber}</Text>
          </View>
        </View>

        <View style={s.signature}>
          <View style={s.signatureLine} />
          <Text style={s.signatureName}>
            Cô My Trầm – Giáo viên &amp; Sáng lập viên
          </Text>
        </View>

        <Text style={s.verifyUrl}>
          Xác minh tại: {verifyUrl}
        </Text>
      </Page>
    </Document>
  )
}
