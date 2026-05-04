import React, { useCallback, useMemo, useState } from 'react';
import { useContext } from 'react';
import 确认ationModal, { 确认ationModalProps } from '../components/确认ationModal/确认ationModal';


type Props = {
  children: React.ReactNode;
};

export type 确认ationAttributes = Omit<确认ationModalProps, 'isOpen'>

const confirmationDefaultValue = {
  show确认ation: (
    open: boolean,
    confirmationModalAttrs?: 确认ationAttributes
  ) => null
};

export const 确认ationContext = React.createContext(
  confirmationDefaultValue
);

const 确认ationModalProvider = ({ children }: Props) => {
  const [confirmationState, set确认ationState] = useState(
    {} as 确认ationAttributes
  );
  const [open, setOpen] = useState<boolean>(false);
  const show确认ation = useCallback(
    (open: boolean, confirmationModalAttrs?: 确认ationAttributes) => {
      if (confirmationModalAttrs) {
        set确认ationState({ ...confirmationModalAttrs });
      }
      setOpen(open);
    },
    []
  );

  const value = useMemo(() => ({ show确认ation }), [show确认ation]);
  return (
    <确认ationContext.Provider value={value as any}>
      {children}
      {open ? (
        <确认ationModal
          {...confirmationState}
          isOpen={open}
          on关闭={() => setOpen(false)}
        />
      ) : null}
    </确认ationContext.Provider>
  );
};
export const 确认ationProvider = React.memo(确认ationModalProvider);

export const use确认ation = () => useContext(确认ationContext);
