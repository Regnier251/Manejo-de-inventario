import Swal from "sweetalert2";
import { supabase } from "../index";

// TODO: remove any

export const InsertUser = async(p:any) => {
    const { data, error } = await supabase
        .from('Users').insert(p).select().maybeSingle();
    if (error) {
        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Error al insertar el usuario: ' + error.message,
        });
        return null;
    }
    if (data) {
        Swal.fire({
            icon: 'success',
            title: 'Éxito',
            text: 'Usuario insertado correctamente',
        });
        return data;
    }
}