import { memo } from "react";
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
  const { getUser } = useUser();
  const { data } = getUser();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });
  const onSubmit = (data: any) => console.log(data);

  return (
    <div>
      <div className="container">
        <form onSubmit={handleSubmit(onSubmit)}>
          <input {...register("first_name")} />
          <p>{errors.first_name?.message}</p>

          <input {...register("last_name")} />
          <p>{errors.last_name?.message}</p>
          <input {...register("region")} />
          <p>{errors.region?.message}</p>
          <input {...register("gender")} />
          <p>{errors.gender?.message}</p>

          <input type="submit" />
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
                <p>{item.gender}</p>
                <p>{item.region}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default memo(Main);
