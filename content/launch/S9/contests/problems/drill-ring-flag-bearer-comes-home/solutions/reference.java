import java.io.*;
import java.util.*;

public class Main {
    // Command i is type[i] k[i]. Return the number of good stretches.
    static long homeStretches(int n, int x, int[] type, int[] k) {
        HashMap<Integer, Integer> seen = new HashMap<>();
        seen.put(0, 1);
        int flip = 0;
        long shift = 0, total = 0;
        for (int i = 0; i < type.length; i++) {
            if (type[i] == 1) {
                shift = (shift + k[i]) % n;
            } else {
                flip = 1 - flip;
                shift = (k[i] - shift + n) % n;
            }
            int key = (int) shift * 2 + flip;
            int need = (int) (((2L * x - shift) % n + n) % n);
            total += seen.getOrDefault(key, 0);
            total += seen.getOrDefault(need * 2 + 1 - flip, 0);
            seen.merge(key, 1, Integer::sum);  // viz: prefix
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int x = in.nextInt();
        int q = in.nextInt();
        int[] type = new int[q];
        int[] k = new int[q];
        for (int i = 0; i < q; i++) {
            type[i] = in.nextInt();
            k[i] = in.nextInt();
        }
        System.out.println(homeStretches(n, x, type, k));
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
