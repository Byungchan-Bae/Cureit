import ToolCard from '../ToolCard'

export default function ToolCardExample() {
  return (
    <div className="p-4">
      <ToolCard
        name="ChatGPT"
        description="대화형 AI로 질문에 답변하고, 글쓰기를 도와주며, 아이디어를 브레인스토밍할 수 있습니다."
        category="대화형 AI"
        priceType="무료"
        url="https://chat.openai.com"
        onSave={() => console.log("Saved")}
        onClick={() => console.log("Clicked")}
      />
    </div>
  )
}
