import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Section,
  Text,
} from '@react-email/components'

type CertificateIssuedEmailProps = {
  studentName: string
  cohortName: string
  certNumber: string
  verifyUrl: string
  pdfUrl?: string | null
}

export default function CertificateIssuedEmail({
  studentName,
  cohortName,
  certNumber,
  verifyUrl,
  pdfUrl,
}: CertificateIssuedEmailProps) {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://mytramyoga.com'

  return (
    <Html>
      <Head />
      <Preview>Chứng chỉ YTT 200h của bạn đã sẵn sàng!</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={logo}>My Trầm Yoga</Heading>
          <Hr style={hr} />

          <Text style={greeting}>Xin chào {studentName},</Text>

          <Section style={celebrationBox}>
            <Text style={celebrationEmoji}>🎓</Text>
            <Text style={celebrationTitle}>Chúc mừng!</Text>
            <Text style={celebrationText}>
              Bạn đã hoàn thành xuất sắc chương trình Yoga Teacher Training 200 giờ!
            </Text>
          </Section>

          <Section style={card}>
            <Text style={cardDetail}>📋 Khoá: {cohortName}</Text>
            <Text style={cardDetail}>🔢 Số chứng chỉ: {certNumber}</Text>
            <Text style={cardDetail}>🔗 Xác minh: <Link href={verifyUrl}>{verifyUrl}</Link></Text>
          </Section>

          {pdfUrl && (
            <Button style={button} href={pdfUrl}>
              Tải chứng chỉ PDF
            </Button>
          )}

          <Button style={secondaryButton} href={verifyUrl}>
            Xem trang xác minh
          </Button>

          <Text style={paragraph}>
            Cô rất tự hào về hành trình của bạn. Chúc bạn tiếp tục lan tỏa
            tình yêu yoga đến mọi người xung quanh. 🙏
          </Text>

          <Hr style={hr} />
          <Text style={footer}>
            My Trầm Yoga · <Link href={`${appUrl}`}>mytramyoga.com</Link>
          </Text>
        </Container>
      </Body>
    </Html>
  )
}

const main = { backgroundColor: '#f8f3e9', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }
const container = { margin: '0 auto', padding: '40px 20px', maxWidth: '560px' }
const logo = { color: '#2D6A4F', fontSize: '24px', fontWeight: '600' as const, textAlign: 'center' as const, margin: '0 0 20px' }
const hr = { borderColor: '#e0d5c1', margin: '20px 0' }
const greeting = { fontSize: '16px', color: '#1F2937' }
const paragraph = { fontSize: '14px', lineHeight: '24px', color: '#4B5563' }
const card = { backgroundColor: '#ffffff', borderRadius: '8px', padding: '20px', margin: '16px 0', border: '1px solid #e0d5c1' }
const cardDetail = { fontSize: '14px', color: '#4B5563', margin: '6px 0' }
const celebrationBox = { textAlign: 'center' as const, padding: '24px', margin: '16px 0' }
const celebrationEmoji = { fontSize: '48px', margin: '0 0 8px' }
const celebrationTitle = { fontSize: '24px', fontWeight: '700' as const, color: '#2D6A4F', margin: '0 0 8px' }
const celebrationText = { fontSize: '16px', color: '#4B5563', margin: '0' }
const button = { backgroundColor: '#2D6A4F', borderRadius: '6px', color: '#ffffff', fontSize: '14px', fontWeight: '600' as const, textDecoration: 'none', textAlign: 'center' as const, display: 'block', padding: '12px 24px', margin: '16px 0' }
const secondaryButton = { backgroundColor: 'transparent', borderRadius: '6px', color: '#2D6A4F', fontSize: '14px', fontWeight: '600' as const, textDecoration: 'none', textAlign: 'center' as const, display: 'block', padding: '12px 24px', margin: '8px 0', border: '2px solid #2D6A4F' }
const footer = { color: '#9CA3AF', fontSize: '12px', textAlign: 'center' as const }
