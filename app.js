let supabaseUrl = "https://mmjtnatqtukmmgdgwfbk.supabase.co"
let supabaseKey = "sb_publishable_8DEi0A4ldPsPRyT7O979Gw_k2Dz9zpE"

const {createClient} = supabase

const client = createClient(supabaseUrl,supabaseKey)

document.addEventListener("DOMContentLoaded", async () => {
    if (!window.supabase) {
        await new Promise((resolve, reject) => {
            const script = document.createElement("script");
            script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }

    const client = window.supabase.createClient(supabaseUrl, supabaseKey);
    const form = document.querySelector("#studentRegistration");

    if (!form) {
        console.error("Form not found");
        return;
    }

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        console.log("Form Data:", data);

        const { data: insertedData, error } = await client
            .from("student_data")
             .insert([data])
            .select();

        

        console.log("Saved:", insertedData);
        alert("Student successfully registered!");
        form.reset();
    });
});