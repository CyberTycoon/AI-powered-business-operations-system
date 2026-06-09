export interface ModuleContract<TInput, TOutput, TSummary> {
  ingest(data: unknown): Promise<TInput>
  process(input: TInput): Promise<TOutput>
  store(output: TOutput): Promise<void>
  report(period: 'daily' | 'weekly'): Promise<TSummary>
}
