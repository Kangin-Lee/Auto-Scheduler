import { createContext, useContext, useState } from 'react';

const ScheduleExecutionContext = createContext(null);

export function ScheduleExecutionProvider({ children }) {
  const [isScheduleRunning, setIsScheduleRunning] = useState(true);

  return (
    <ScheduleExecutionContext.Provider
      value={{
        isScheduleRunning,
        setIsScheduleRunning,
      }}
    >
      {children}
    </ScheduleExecutionContext.Provider>
  );
}

export function useScheduleExecution() {
  const context = useContext(ScheduleExecutionContext);

  if (!context) {
    throw new Error(
      'useScheduleExecution은 ScheduleExecutionProvider 내부에서 사용해야 합니다.'
    );
  }

  return context;
}