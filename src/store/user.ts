import { devtools } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";
import { createWithEqualityFn as create } from "zustand/traditional";
import { shallow } from "zustand/shallow";

interface State {
  id: string;
  deviceId: string;
  createdAt: number;
  updatedAt: number;
}

interface Actions {
  updateUser: (user: Partial<State>) => void;
}

const initialState: State = {
  id: "",
  deviceId: "",
  createdAt: Date.now(),
  updatedAt: Date.now(),
};

const useUserStore = create<State & Actions>()(
  devtools(
    immer((set) => ({
      ...initialState,
      updateUser: (user) =>
        set((state) => {
          state.id = user.id ?? state.id;
          state.deviceId = user.deviceId ?? state.deviceId;
          state.createdAt = user.createdAt ?? state.createdAt;
          state.updatedAt = user.updatedAt ?? state.updatedAt;
        }),
    })),
    {
      name: "user-store",
    }
  ),
  shallow
);

export default useUserStore;
