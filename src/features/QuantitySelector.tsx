import { MinusOutlined, PlusOutlined } from '@ant-design/icons'

export function QuantitySelector({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const handleDecrease = () => {
    if (value > 1) {
      onChange(value - 1)
    }
  }

  const handleIncrease = () => {
    onChange(value + 1)
  }

  return (
    <div className="flex items-center">
      <div className="flex items-center bg-gray-50 rounded-lg border border-gray-200 p-1">
        <button
          onClick={handleDecrease}
          disabled={value <= 1}
          className={`w-8 h-8 flex items-center justify-center rounded-md transition-all duration-200 ${value <= 1
              ? 'text-gray-300 cursor-not-allowed'
              : 'bg-white text-gray-600 shadow-sm hover:text-indigo-600'
            }`}
        >
          <MinusOutlined className="text-xs" />
        </button>

        <input
          type="number"
          min={1}
          value={value}
          onChange={e => {
            const val = parseInt(e.target.value)
            if (!isNaN(val) && val >= 1) {
              onChange(val)
            }
          }}
          className="w-12 text-center bg-transparent text-gray-900 font-semibold focus:outline-none appearance-none m-0"
        />

        <button
          onClick={handleIncrease}
          className="w-8 h-8 flex items-center justify-center rounded-md bg-white text-gray-600 shadow-sm hover:text-indigo-600 transition-all duration-200"
        >
          <PlusOutlined className="text-xs" />
        </button>
      </div>
    </div>
  )
}
