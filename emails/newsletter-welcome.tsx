import { Body, Container, Head, Heading, Hr, Html, Preview, Text } from '@react-email/components'

type NewsletterWelcomeEmailProps = {
  name?: string
}

export default function NewsletterWelcomeEmail({ name }: NewsletterWelcomeEmailProps) {
  const displayName = name?.trim() || 'bạn'

  return (
    <Html>
      <Head />
      <Preview>Chào mừng bạn đến với My Trầm Yoga</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={heading}>Cảm ơn {displayName} đã đăng ký</Heading>
          <Hr style={hr} />
          <Text style={paragraph}>
            Bạn đã được thêm vào danh sách nhận bản tin từ My Trầm Yoga. Chúng tôi sẽ gửi các bài viết mới, lịch lớp và cập nhật chương trình YTT định kỳ.
          </Text>
          <Text style={paragraph}>Namaste.</Text>
        </Container>
      </Body>
    </Html>
  )
}

const main = { backgroundColor: '#f8f3e9', fontFamily: 'Inter, Arial, sans-serif' }
const container = { margin: '0 auto', padding: '24px', maxWidth: '620px' }
const heading = { color: '#2d6a4f', fontSize: '24px', margin: '0 0 12px' }
const hr = { borderColor: '#e0d5c1', margin: '12px 0 20px' }
const paragraph = { color: '#374151', fontSize: '14px', lineHeight: '24px' }
