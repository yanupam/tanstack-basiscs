import { useQuery } from '@tanstack/react-query'
import { editorApiService } from './api'

export const useEditors = () =>
  useQuery({
    queryKey: ['editors'],
    queryFn: editorApiService.getEditors,
  })
