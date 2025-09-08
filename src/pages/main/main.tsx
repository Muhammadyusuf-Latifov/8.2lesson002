import { memo, useState } from "react";
import { useUser } from "../../service/getItem";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup
  .object({
    first_name: yup.string().required(),
    last_name: yup.string().required(),
    region: yup.string().required(),
    gender: yup.string().required(),
  })
  .required();

const Main = () => {
  const [editId, setEditId] = useState<any>(null);
  const { getUser, deleteUser, createUser, updateUser } = useUser();
  const { data } = getUser();
  const { mutate } = deleteUser();
  const { mutate: yangiYaratilgan } = createUser();
  const { mutate: yangilash } = updateUser();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });
  const onSubmit = (data: any) => {
    if (editId) {
      yangilash({ id: editId, updated: data });
      setEditId(null);
      reset({
        first_name: "",
        last_name: "",
        region: "",
        gender: "",
      });
    } else {
      yangiYaratilgan(data);
      reset();
    }
  };

  return (
    <div>
      <div className="container">
        <form
          className="w-[400px]  mx-auto mb-[100px] mt-[20px]"
          onSubmit={handleSubmit(onSubmit)}
        >
          <input
            placeholder="Enter your full name"
            {...register("first_name")}
          />
          <p className="text-[12px] text-[#d00000]">
            {errors.first_name?.message}
          </p>

          <input
            placeholder="Enter your last name"
            {...register("last_name")}
          />
          <p className="text-[12px] text-[#d00000]">
            {errors.last_name?.message}
          </p>
          <input placeholder="Enter your region" {...register("region")} />
          <p className="text-[12px] text-[#d00000]">{errors.region?.message}</p>
          <input placeholder="Enter your gender" {...register("gender")} />
          <p className="text-[12px] text-[#d00000]">{errors.gender?.message}</p>

          <input className="bg-[#ddd]" type="submit" />
        </form>

        <div className="grid grid-cols-4 gap-[12px]">
          {data?.map((item: any) => (
            <div className="border border-[#ddd] p-[20px]" key={item.id}>
              <div className="h-[80px] flex items-center justify-center">
                <p className="">•••</p>
              </div>
              <div>
                <p>{item.first_name}</p>
                <p>{item.last_name}</p>
                <p>{item.region}</p>
                <p>{item.gender}</p>
                <div className="flex items-center justify-center gap-[12px] mt-[20px]">
                  <button
                    onClick={() => {
                      reset(item);
                      setEditId(item.id);
                    }}
                    className="px-[40px] py-[12px] rounded-[12px] border text-[#fff] bg-[dodgerblue]"
                  >
                    Update
                  </button>
                  <button
                    onClick={() => mutate(item.id)}
                    className="px-[40px] py-[12px] bg-[#d00000] text-[#fff] rounded-[12px] border"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default memo(Main);
