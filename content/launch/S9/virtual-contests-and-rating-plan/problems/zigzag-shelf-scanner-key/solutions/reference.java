import java.io.*;
import java.util.*;

public class Main {
    // x[i] is the code of parcel i (0-based). Return {number of keys, smallest key}.
    static int[] goodKeys(int n, int[] x) {
        int fixedBits = 0, key = 0;
        for (int i = 0; i + 1 < n; i++) {
            int differ = x[i] ^ x[i + 1];
            if (differ == 0) return new int[] {0, -1};
            int bit = 31 - Integer.numberOfLeadingZeros(differ);  // viz: pair
            int want = ((x[i] >> bit) & 1) ^ (i & 1);
            if (((fixedBits >> bit) & 1) == 1 && ((key >> bit) & 1) != want) return new int[] {0, -1};
            fixedBits |= 1 << bit;
            key |= want << bit;  // viz: force
        }
        return new int[] {1 << (30 - Integer.bitCount(fixedBits)), key};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] x = new int[n];
        for (int i = 0; i < n; i++) x[i] = in.nextInt();
        int[] answer = goodKeys(n, x);
        System.out.println(answer[0] + " " + answer[1]);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
