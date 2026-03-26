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

type CreditAddedEmailProps = {
  studentName: string
  creditsAdded: number
  newBalance: number
  transactionId: string
}

export default function CreditAddedEmail({
  studentName,
  creditsAdded,
  newBalance,
  transactionId,
}: CreditAddedEmailProps) {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://mytramyoga.com'

  return (
    <Html>
      <Head />
      <Preview>{`Nạp credit thành công – +${creditsAdded} credit`}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={logo}>My Trầm Yoga</Heading>
          <Hr style={hr} />

          <Text style={greeting}>Xin chào {studentName},</Text>
          <Text style={paragraph}>
            Thanh toán của bạn đã được xử lý thành công:
          </Text>

          <Section style={card}>
            <Text style={cardDetail}>💳 Credit nạp thêm: <strong>+{creditsAdded}</strong></Text>
            <Text style={cardDetail}>💰 Số dư hiện tại: <strong>{newBalance} credit</strong></Text>
            <Text style={cardDetail}>🔢 Mã giao dịch: {transactionId}</Text>
          </Section>

          <Button style={button} href={`${appUrl}/learn/schedule`}>
            Đặt lịch ngay
          </Button>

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
const button = { backgroundColor: '#2D6A4F', borderRadius: '6px', color: '#ffffff', fontSize: '14px', fontWeight: '600' as const, textDecoration: 'none', textAlign: 'center' as const, display: 'block', padding: '12px 24px', margin: '16px 0' }
const footer = { color: '#9CA3AF', fontSize: '12px', textAlign: 'center' as const }
