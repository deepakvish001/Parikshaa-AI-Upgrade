import java.io.*;
import java.util.*;

public class Main {
    static int asked = 0, N, K;
    static int[] WEIGHT;

    // The weight of box i. At most 2k - 1 calls.
    static int ask(int i) {
        if (++asked > 2 * K - 1 || i < 1 || i > N) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        return WEIGHT[i];
    }

    // Return the weights of the k lightest boxes in increasing order.
    static int[] lightestBoxes(int n, int k) {
        // TODO: your code here
        return new int[k];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        N = in.nextInt();
        K = in.nextInt();
        WEIGHT = new int[N + 1];
        for (int i = 1; i <= N; i++) WEIGHT[i] = in.nextInt();
        // call lightestBoxes(N, K) and print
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
