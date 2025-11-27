import { Pagination, ConfigProvider } from 'antd'
import { useAppDispatch, useAppSelector } from '../store'
import { setPage, setPageSize } from '../store/filterSlice'

export function PaginationBar({ total }: { total: number }) {
  const f = useAppSelector(s => s.filter)
  const d = useAppDispatch()

  return (
    <div className="flex justify-center py-10">
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: '#4f46e5', // Indigo-600
            borderRadius: 8,
          },
          components: {
            Pagination: {
              itemActiveBg: '#eef2ff', // Indigo-50
            },
          },
        }}
      >
        <Pagination
          current={f.page}
          pageSize={f.pageSize}
          total={total}
          showSizeChanger
          onChange={(p, ps) => { d(setPage(p)); d(setPageSize(ps)) }}
          className="shadow-sm bg-white px-4 py-2 rounded-xl border border-gray-100"
        />
      </ConfigProvider>
    </div>
  )
}
