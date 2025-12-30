export interface Web3FormData {
  access_key: string;
  [key: string]: any;
}

export interface Web3FormsResponse {
  success: boolean;
  message: string;
}

export async function submitWeb3Form(data: Record<string, any>): Promise<Web3FormsResponse> {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
  
  if (!accessKey) {
    throw new Error('Web3Forms access key not found in environment variables');
  }

  const formData: Web3FormData = {
    access_key: accessKey,
    ...data
  };

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result: Web3FormsResponse = await response.json();
    return result;
  } catch (error) {
    console.error('Web3Forms submission error:', error);
    throw error;
  }
}
